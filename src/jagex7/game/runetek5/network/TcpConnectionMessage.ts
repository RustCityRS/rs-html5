import type { Isaac } from '../../../encryption/Isaac';
import { OutgoingMessage } from './OutgoingMessage';

// 822 obf: bootstrap.beg.c
// 822 obf: bootstrap.beg
export class TcpConnectionMessage {
    // 822 obf: bootstrap.beg.a
    static readonly #field_5988 = new Array<
        OutgoingMessage & {
            // 822 obf: bootstrap._th
            method_639: () => void;
        }
    >(300);

    // 822 obf: bootstrap.beg.d
    static #field_5989 = 0;

    // 822 obf: bootstrap.beg.b
    static readonly #method_4800 = (arg0: unknown, arg1: unknown, arg2?: Isaac) => {
        let var1: OutgoingMessage & {
            // 822 obf: bootstrap._th
            method_639: () => void;
        };
        if (TcpConnectionMessage.#field_5989 === 0) {
            const instance = OutgoingMessage();
            function installMethod_639(value: typeof instance & Partial<typeof var1>): asserts value is typeof var1 {
                value.method_639 = (): void => {
                    if (TcpConnectionMessage.#field_5989 < TcpConnectionMessage.#field_5988.length) {
                        TcpConnectionMessage.#field_5988[TcpConnectionMessage.#field_5989++] = var1;
                    }
                };
            }
            installMethod_639(instance);
            var1 = instance;
        } else {
            var1 = TcpConnectionMessage.#field_5988[--TcpConnectionMessage.#field_5989];
        }
        (var1.setup as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2_2: typeof arg2) => void) & typeof var1.setup)(arg0, arg1, arg2);
        return var1;
    };

    private constructor() {}

    // 822 obf: bootstrap.beg._mic
    static readonly createClientMessage: (
        arg0: unknown,
        arg1: unknown,
        arg2?: Isaac
    ) => OutgoingMessage & {
        // 822 obf: bootstrap._th
        method_639: () => void;
    } = TcpConnectionMessage.#method_4800;
}
