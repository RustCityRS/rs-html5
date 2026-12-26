import type { GameStateManager } from '../GameStateManager';
import { LinkedList } from '../../datastructure/LinkedList';
import { ChatType } from '../../game/shared/framework/chat/ChatType';
import { class_150 } from '../../unidentified/class_150';

// 783 obf: bootstrap.bvj.i
let method_4945: (
    arg0: number,
    arg1: number,
    arg2: string,
    arg3: string,
    arg4: string,
    arg5: unknown,
    arg6?: unknown,
    arg7?: unknown
) => void;
// 783 obf: bootstrap.bvj.k
let method_4946: () => void;

// 783 obf: bootstrap.bvj.d
// 783 obf: bootstrap.bvj
export class ChatHistory {
    // Candidate method: _thb = getPrevUID
    // Candidate method: _thc = getNextUID
    // 783 obf: bootstrap.bvj.o
    static #field_6241: {
        // 783 obf: bootstrap._bwm
        field_1693: typeof GameStateManager;
    };

    // 783 obf: bootstrap.bvj.e
    static #field_6242 = 0;

    // 783 obf: bootstrap.bvj.q
    static #field_6243 = 0;

    // 783 obf: bootstrap.bvj.c
    static #field_6244 = 0;

    // 783 obf: bootstrap.bvj.n
    static readonly #field_6245 = 0;

    // 783 obf: bootstrap.bvj.a
    static readonly #field_6246 = 100;

    // 783 obf: bootstrap.bvj.h
    static #field_6247: Record<number, { length: number; field_3774: unknown[] }>;

    // 783 obf: bootstrap.bvj.r
    static #field_6248: Record<number, { field_574: { getID: () => number }; next: { getID: () => number } }>;

    // 783 obf: bootstrap.bvj.m
    static readonly #field_6249 = new LinkedList();

    // 783 obf: bootstrap.bvj.f
    static #field_6250 = 0;

    private constructor() {}

    // 783 obf: bootstrap.bvj._tgl
    static method_2493(): number {
        return ChatHistory.#field_6242;
    }

    // 783 obf: bootstrap.bvj._tgm
    static method_3462(arg0: number): void {
        ChatHistory.#field_6242 = arg0;
    }

    // 783 obf: bootstrap.bvj._tgo
    static method_3461(): number {
        return ChatHistory.#field_6243;
    }

    // 783 obf: bootstrap.bvj._tgp
    static method_3463(arg0: number): void {
        ChatHistory.#field_6243 = arg0;
    }

    // 783 obf: bootstrap.bvj._tgq
    static method_3603(): number {
        return ChatHistory.#field_6250;
    }

    // 783 obf: bootstrap.bvj.b
    // 783 obf: bootstrap.bvj._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._bwm
        field_1693: typeof GameStateManager;
    }): void {
        ChatHistory.#field_6241 = arg0;
        method_4946();
    }

    // 783 obf: bootstrap.bvj.g
    // 783 obf: bootstrap.bvj._cag
    static method_2501(arg0?: unknown, arg1?: unknown): void {}

    // 783 obf: bootstrap.bvj.j
    // 783 obf: bootstrap.bvj._tgr
    static method_2248(arg0: unknown): void {
        method_4945(ChatType.field_2891, 0, '', '', '', arg0);
    }

    // 783 obf: bootstrap.bvj._tgs
    static method_2498(
        arg0: number,
        arg1: number,
        arg2: string,
        arg3: string,
        arg4: string,
        arg5: unknown,
        arg6?: unknown,
        arg7?: unknown
    ): void {
        let var1 = ChatHistory.#field_6247[arg0];
        if (var1 === undefined) {
            var1 = ChatHistory.#field_6247[arg0] = {
                field_3774: new Array<unknown>(ChatHistory.#field_6246),
                length: 0
            };
        }
        let var2 = var1.field_3774[ChatHistory.#field_6246 - 1];
        for (let var3 = var1.length; var3 > 0; var3--) {
            if (var3 === ChatHistory.#field_6246) {
                continue;
            }
            var1.field_3774[var3] = var1.field_3774[var3 - 1];
        }
        const var4 = {
            id: ChatHistory.#field_6244++,
            field_3636: ChatHistory.#field_6241.field_1693.method_1746(),
            type: arg0,
            flags: arg1,
            field_3637: arg2,
            field_3638: arg3,
            field_3639: arg4,
            field_3263: arg6,
            field_3640: arg7,
            field_3641: arg5
        };
        if (var2 !== undefined) {
            delete ChatHistory.#field_6248[(var2 as typeof var2 & { getID: () => number }).getID()];
            (ChatHistory.#field_6249 as { unlink: (arg0: {} | null) => void }).unlink(var2);
            (
                var2 as typeof var2 & {
                    method_3365: (arg0: {
                        id: number;
                        field_3636: number;
                        type: number;
                        flags: number;
                        field_3637: string;
                        field_3638: string;
                        field_3639: string;
                        field_3263: unknown;
                        field_3640: unknown;
                        field_3641: unknown;
                    }) => void;
                }
            ).method_3365(var4);
        } else {
            var2 = (class_150 as ((arg0: typeof var4) => class_150) & typeof class_150)(var4);
        }
        var1.field_3774[0] = var2;
        ChatHistory.#field_6248[var4.id] = var2 as { field_574: { getID: () => number }; next: { getID: () => number } };
        (ChatHistory.#field_6249 as { method_426: (arg0: unknown) => void }).method_426(var2);
        if (var1.length < ChatHistory.#field_6246) {
            var1.length++;
        }
        ChatHistory.#field_6250 = var4.field_3636;
    }

    // 783 obf: bootstrap.bvj._tgw
    static method_3466(arg0: number): number {
        if (ChatHistory.#field_6247[arg0] === undefined) {
            return 0;
        } else {
            return ChatHistory.#field_6247[arg0].length;
        }
    }

    // 783 obf: bootstrap.bvj._tgx
    static method_3464(arg0: number, arg1: number): unknown {
        if (ChatHistory.#field_6247[arg0] === undefined) {
            return undefined;
        } else {
            return ChatHistory.#field_6247[arg0].field_3774[arg1];
        }
    }

    // 783 obf: bootstrap.bvj._tgz
    static method_3465(arg0: number): { field_574: { getID: () => unknown }; next: { getID: () => unknown } } {
        return ChatHistory.#field_6248[arg0];
    }

    // 783 obf: bootstrap.bvj._thb
    static method_3468(arg0: number): number {
        if (ChatHistory.#field_6248[arg0] === undefined) {
            return -1;
        }
        if (ChatHistory.#field_6248[arg0].field_574 === (ChatHistory.#field_6249 as { field_575: unknown }).field_575) {
            return -1;
        } else {
            return ChatHistory.#field_6248[arg0].field_574.getID();
        }
    }

    // 783 obf: bootstrap.bvj._thc
    static method_3467(arg0: number): number {
        if (ChatHistory.#field_6248[arg0] === undefined) {
            return -1;
        }
        if (ChatHistory.#field_6248[arg0].next === (ChatHistory.#field_6249 as { field_575: unknown }).field_575) {
            return -1;
        } else {
            return ChatHistory.#field_6248[arg0].next.getID();
        }
    }

    // 783 obf: bootstrap.bvj._bki
    static method_388(): void {
        ChatHistory.#field_6247 = {};
        ChatHistory.#field_6248 = {};
        ChatHistory.#field_6244 = 0;
    }
}

// 783 obf: bootstrap.bvj.i
method_4945 = ChatHistory.method_2498;

// 783 obf: bootstrap.bvj.k
method_4946 = ChatHistory.method_388;
