import { OutgoingMessage } from './OutgoingMessage';

// 854 obf: bootstrap.bs.c
// 854 obf: bootstrap.bs
export class TcpConnectionMessage {
    // 854 obf: bootstrap.bs.b
    static readonly #field_6135 = new Array<
        OutgoingMessage & {
            // 854 obf: bootstrap._tn
            method_82: () => void;
        }
    >(300);

    // 854 obf: bootstrap.bs.a
    static #field_6136 = 0;

    // 854 obf: bootstrap.bs.d
    static readonly #method_4840 = (arg0: unknown, arg1: unknown, arg2?: unknown) => {
        let var1: OutgoingMessage & {
            // 854 obf: bootstrap._tn
            method_82: () => void;
        };
        if (TcpConnectionMessage.#field_6136 === 0) {
            const instance = OutgoingMessage();
            function installMethod_82(value: typeof instance & Partial<typeof var1>): asserts value is typeof var1 {
                value.method_82 = (): void => {
                    if (TcpConnectionMessage.#field_6136 < TcpConnectionMessage.#field_6135.length) {
                        TcpConnectionMessage.#field_6135[TcpConnectionMessage.#field_6136++] = var1;
                    }
                };
            }
            installMethod_82(instance);
            var1 = instance;
        } else {
            var1 = TcpConnectionMessage.#field_6135[--TcpConnectionMessage.#field_6136];
        }
        (var1.setup as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2_2: typeof arg2) => void) & typeof var1.setup)(arg0, arg1, arg2);
        return var1;
    };

    private constructor() {}

    // 854 obf: bootstrap.bs._mmt
    static readonly createClientMessage: (
        arg0: unknown,
        arg1: unknown,
        arg2?: unknown
    ) => OutgoingMessage & {
        // 854 obf: bootstrap._tn
        method_82: () => void;
    } = TcpConnectionMessage.#method_4840;
}
