import type { Isaac } from '../../../encryption/Isaac';
import { OutgoingMessage } from './OutgoingMessage';

// 780 obf: bootstrap.jd.c
// 780 obf: bootstrap.jd
export class TcpConnectionMessage {
    // 780 obf: bootstrap.jd.d
    static readonly #field_5684 = new Array<
        OutgoingMessage & {
            // 780 obf: bootstrap._tf
            method_1038: () => void;
        }
    >(300);

    // 780 obf: bootstrap.jd.b
    static #field_5685 = 0;

    // 780 obf: bootstrap.jd.a
    static readonly #method_4571 = (arg0: unknown, arg1: unknown, arg2?: Isaac) => {
        let var1: OutgoingMessage & {
            // 780 obf: bootstrap._tf
            method_1038: () => void;
        };
        if (TcpConnectionMessage.#field_5685 === 0) {
            const instance = OutgoingMessage();
            function installMethod_1038(value: typeof instance & Partial<typeof var1>): asserts value is typeof var1 {
                value.method_1038 = (): void => {
                    if (TcpConnectionMessage.#field_5685 < TcpConnectionMessage.#field_5684.length) {
                        TcpConnectionMessage.#field_5684[TcpConnectionMessage.#field_5685++] = var1;
                    }
                };
            }
            installMethod_1038(instance);
            var1 = instance;
        } else {
            var1 = TcpConnectionMessage.#field_5684[--TcpConnectionMessage.#field_5685];
        }
        (var1.setup as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2_2: typeof arg2) => void) & typeof var1.setup)(arg0, arg1, arg2);
        return var1;
    };

    private constructor() {}

    // 780 obf: bootstrap.jd._lyr
    static readonly createClientMessage: (
        arg0: unknown,
        arg1: unknown,
        arg2?: Isaac
    ) => OutgoingMessage & {
        // 780 obf: bootstrap._tf
        method_1038: () => void;
    } = TcpConnectionMessage.#method_4571;
}
