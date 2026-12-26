import type { Isaac } from '../../../encryption/Isaac';
import { OutgoingMessage } from './OutgoingMessage';

// 831 obf: bootstrap.bbh.b
// 831 obf: bootstrap.bbh
export class TcpConnectionMessage {
    // 831 obf: bootstrap.bbh.c
    static readonly #field_5873 = new Array<
        OutgoingMessage & {
            // 831 obf: bootstrap._ud
            method_1007: () => void;
        }
    >(300);

    // 831 obf: bootstrap.bbh.a
    static #field_5874 = 0;

    // 831 obf: bootstrap.bbh.d
    static readonly #method_4723 = (arg0: unknown, arg1: unknown, arg2?: Isaac) => {
        let var1: OutgoingMessage & {
            // 831 obf: bootstrap._ud
            method_1007: () => void;
        };
        if (TcpConnectionMessage.#field_5874 === 0) {
            const instance = OutgoingMessage();
            function installMethod_1007(value: typeof instance & Partial<typeof var1>): asserts value is typeof var1 {
                value.method_1007 = (): void => {
                    if (TcpConnectionMessage.#field_5874 < TcpConnectionMessage.#field_5873.length) {
                        TcpConnectionMessage.#field_5873[TcpConnectionMessage.#field_5874++] = var1;
                    }
                };
            }
            installMethod_1007(instance);
            var1 = instance;
        } else {
            var1 = TcpConnectionMessage.#field_5873[--TcpConnectionMessage.#field_5874];
        }
        (var1.setup as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2_2: typeof arg2) => void) & typeof var1.setup)(arg0, arg1, arg2);
        return var1;
    };

    private constructor() {}

    // 831 obf: bootstrap.bbh._moa
    static readonly createClientMessage: (
        arg0: unknown,
        arg1: unknown,
        arg2?: Isaac
    ) => OutgoingMessage & {
        // 831 obf: bootstrap._ud
        method_1007: () => void;
    } = TcpConnectionMessage.#method_4723;
}
