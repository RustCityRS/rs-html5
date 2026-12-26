import type { GameStateManager } from '../GameStateManager';
import { LinkedList } from '../../datastructure/LinkedList';
import { ChatType } from '../../game/shared/framework/chat/ChatType';
import { class_140 } from '../../unidentified/class_140';

// 780 obf: bootstrap.bct.o
let method_4728: (
    arg0: number,
    arg1: number,
    arg2: string,
    arg3: string,
    arg4: string,
    arg5: unknown,
    arg6?: unknown,
    arg7?: unknown
) => void;
// 780 obf: bootstrap.bct.f
let method_4729: () => void;

// 780 obf: bootstrap.bct.h
// 780 obf: bootstrap.bct
export class ChatHistory {
    // Candidate method: _tfy = getPrevUID
    // Candidate method: _tga = getNextUID
    // 780 obf: bootstrap.bct.d
    static #field_6075: {
        // 780 obf: bootstrap._bwp
        field_1459: typeof GameStateManager;
    };

    // 780 obf: bootstrap.bct.i
    static #field_6076 = 0;

    // 780 obf: bootstrap.bct.n
    static #field_6077 = 0;

    // 780 obf: bootstrap.bct.c
    static #field_6078 = 0;

    // 780 obf: bootstrap.bct.g
    static readonly #field_6079 = 0;

    // 780 obf: bootstrap.bct.b
    static readonly #field_6080 = 100;

    // 780 obf: bootstrap.bct.k
    static #field_6081: Record<number, { length: number; field_3745: unknown[] }>;

    // 780 obf: bootstrap.bct.q
    static #field_6082: Record<number, { field_734: { getID: () => number }; next: { getID: () => number } }>;

    // 780 obf: bootstrap.bct.m
    static readonly #field_6083 = new LinkedList();

    // 780 obf: bootstrap.bct.j
    static #field_6084 = 0;

    private constructor() {}

    // 780 obf: bootstrap.bct._tfg
    static method_3150(): number {
        return ChatHistory.#field_6076;
    }

    // 780 obf: bootstrap.bct._tfi
    static method_3152(arg0: number): void {
        ChatHistory.#field_6076 = arg0;
    }

    // 780 obf: bootstrap.bct._tfk
    static method_3151(): number {
        return ChatHistory.#field_6077;
    }

    // 780 obf: bootstrap.bct._tfm
    static method_3153(arg0: number): void {
        ChatHistory.#field_6077 = arg0;
    }

    // 780 obf: bootstrap.bct._tfo
    static method_2780(): number {
        return ChatHistory.#field_6084;
    }

    // 780 obf: bootstrap.bct.p
    // 780 obf: bootstrap.bct._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._bwp
        field_1459: typeof GameStateManager;
    }): void {
        ChatHistory.#field_6075 = arg0;
        method_4729();
    }

    // 780 obf: bootstrap.bct.e
    // 780 obf: bootstrap.bct._can
    static method_1549(arg0?: unknown, arg1?: unknown): void {}

    // 780 obf: bootstrap.bct.a
    // 780 obf: bootstrap.bct._tfq
    static method_3148(arg0: unknown): void {
        method_4728(ChatType.field_3479, 0, '', '', '', arg0);
    }

    // 780 obf: bootstrap.bct._tfr
    static method_3149(
        arg0: number,
        arg1: number,
        arg2: string,
        arg3: string,
        arg4: string,
        arg5: unknown,
        arg6?: unknown,
        arg7?: unknown
    ): void {
        let var1 = ChatHistory.#field_6081[arg0];
        if (var1 === undefined) {
            var1 = ChatHistory.#field_6081[arg0] = {
                field_3745: new Array<unknown>(ChatHistory.#field_6080),
                length: 0
            };
        }
        let var2 = var1.field_3745[ChatHistory.#field_6080 - 1];
        for (let var3 = var1.length; var3 > 0; var3--) {
            if (var3 === ChatHistory.#field_6080) {
                continue;
            }
            var1.field_3745[var3] = var1.field_3745[var3 - 1];
        }
        const var4 = {
            id: ChatHistory.#field_6078++,
            field_3532: ChatHistory.#field_6075.field_1459.method_1480(),
            type: arg0,
            flags: arg1,
            field_3533: arg2,
            field_3534: arg3,
            field_3535: arg4,
            field_3536: arg6,
            field_3537: arg7,
            field_3510: arg5
        };
        if (var2 !== undefined) {
            delete ChatHistory.#field_6082[(var2 as typeof var2 & { getID: () => number }).getID()];
            (ChatHistory.#field_6083 as { unlink: (arg0: {} | null) => void }).unlink(var2);
            (
                var2 as typeof var2 & {
                    method_3207: (arg0: {
                        id: number;
                        field_3532: number;
                        type: number;
                        flags: number;
                        field_3533: string;
                        field_3534: string;
                        field_3535: string;
                        field_3536: unknown;
                        field_3537: unknown;
                        field_3510: unknown;
                    }) => void;
                }
            ).method_3207(var4);
        } else {
            var2 = (class_140 as ((arg0: typeof var4) => class_140) & typeof class_140)(var4);
        }
        var1.field_3745[0] = var2;
        ChatHistory.#field_6082[var4.id] = var2 as { field_734: { getID: () => number }; next: { getID: () => number } };
        (ChatHistory.#field_6083 as { method_521: (arg0: unknown) => void }).method_521(var2);
        if (var1.length < ChatHistory.#field_6080) {
            var1.length++;
        }
        ChatHistory.#field_6084 = var4.field_3532;
    }

    // 780 obf: bootstrap.bct._tfu
    static method_3162(arg0: number): number {
        if (ChatHistory.#field_6081[arg0] === undefined) {
            return 0;
        } else {
            return ChatHistory.#field_6081[arg0].length;
        }
    }

    // 780 obf: bootstrap.bct._tfw
    static method_3154(arg0: number, arg1: number): unknown {
        if (ChatHistory.#field_6081[arg0] === undefined) {
            return undefined;
        } else {
            return ChatHistory.#field_6081[arg0].field_3745[arg1];
        }
    }

    // 780 obf: bootstrap.bct._tfx
    static method_3161(arg0: number): { field_734: { getID: () => unknown }; next: { getID: () => unknown } } {
        return ChatHistory.#field_6082[arg0];
    }

    // 780 obf: bootstrap.bct._tfy
    static method_3164(arg0: number): number {
        if (ChatHistory.#field_6082[arg0] === undefined) {
            return -1;
        }
        if (ChatHistory.#field_6082[arg0].field_734 === (ChatHistory.#field_6083 as { field_735: unknown }).field_735) {
            return -1;
        } else {
            return ChatHistory.#field_6082[arg0].field_734.getID();
        }
    }

    // 780 obf: bootstrap.bct._tga
    static method_3163(arg0: number): number {
        if (ChatHistory.#field_6082[arg0] === undefined) {
            return -1;
        }
        if (ChatHistory.#field_6082[arg0].next === (ChatHistory.#field_6083 as { field_735: unknown }).field_735) {
            return -1;
        } else {
            return ChatHistory.#field_6082[arg0].next.getID();
        }
    }

    // 780 obf: bootstrap.bct._bkr
    static method_179(): void {
        ChatHistory.#field_6081 = {};
        ChatHistory.#field_6082 = {};
        ChatHistory.#field_6078 = 0;
    }
}

// 780 obf: bootstrap.bct.o
method_4728 = ChatHistory.method_3149;

// 780 obf: bootstrap.bct.f
method_4729 = ChatHistory.method_179;
