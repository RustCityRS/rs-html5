import { OutgoingMessage } from './OutgoingMessage';

// 855 obf: bootstrap.beg.c
// 855 obf: bootstrap.beg
export class TcpConnectionMessage {
    // 855 obf: bootstrap.beg.d
    static readonly #field_5971 = new Array<
        OutgoingMessage & {
            // 855 obf: bootstrap._ts
            method_942: () => void;
        }
    >(300);

    // 855 obf: bootstrap.beg.b
    static #field_5972 = 0;

    // 855 obf: bootstrap.beg.a
    static readonly #method_4796 = (arg0: unknown, arg1: unknown, arg2?: unknown) => {
        let var1: OutgoingMessage & {
            // 855 obf: bootstrap._ts
            method_942: () => void;
        };
        if (TcpConnectionMessage.#field_5972 === 0) {
            const instance = OutgoingMessage();
            function installMethod_942(value: typeof instance & Partial<typeof var1>): asserts value is typeof var1 {
                value.method_942 = (): void => {
                    if (TcpConnectionMessage.#field_5972 < TcpConnectionMessage.#field_5971.length) {
                        TcpConnectionMessage.#field_5971[TcpConnectionMessage.#field_5972++] = var1;
                    }
                };
            }
            installMethod_942(instance);
            var1 = instance;
        } else {
            var1 = TcpConnectionMessage.#field_5971[--TcpConnectionMessage.#field_5972];
        }
        (var1.setup as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2_2: typeof arg2) => void) & typeof var1.setup)(arg0, arg1, arg2);
        return var1;
    };

    private constructor() {}

    // 855 obf: bootstrap.beg._mnb
    static readonly createClientMessage: (
        arg0: unknown,
        arg1: unknown,
        arg2?: unknown
    ) => OutgoingMessage & {
        // 855 obf: bootstrap._ts
        method_942: () => void;
    } = TcpConnectionMessage.#method_4796;
}
