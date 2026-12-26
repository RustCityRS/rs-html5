import type { Isaac } from '../../../encryption/Isaac';
import { OutgoingMessage } from './OutgoingMessage';

// 789 obf: bootstrap.hm.d
// 789 obf: bootstrap.hm
export class TcpConnectionMessage {
    // 789 obf: bootstrap.hm.c
    static readonly #field_5445 = new Array<
        OutgoingMessage & {
            // 789 obf: bootstrap._sz
            method_541: () => void;
        }
    >(300);

    // 789 obf: bootstrap.hm.b
    static #field_5446 = 0;

    // 789 obf: bootstrap.hm.a
    static readonly #method_4599 = (arg0: unknown, arg1: unknown, arg2?: Isaac) => {
        let var1: OutgoingMessage & {
            // 789 obf: bootstrap._sz
            method_541: () => void;
        };
        if (TcpConnectionMessage.#field_5446 === 0) {
            const instance = OutgoingMessage();
            function installMethod_541(value: typeof instance & Partial<typeof var1>): asserts value is typeof var1 {
                value.method_541 = (): void => {
                    if (TcpConnectionMessage.#field_5446 < TcpConnectionMessage.#field_5445.length) {
                        TcpConnectionMessage.#field_5445[TcpConnectionMessage.#field_5446++] = var1;
                    }
                };
            }
            installMethod_541(instance);
            var1 = instance;
        } else {
            var1 = TcpConnectionMessage.#field_5445[--TcpConnectionMessage.#field_5446];
        }
        (var1.setup as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2_2: typeof arg2) => void) & typeof var1.setup)(arg0, arg1, arg2);
        return var1;
    };

    private constructor() {}

    // 789 obf: bootstrap.hm._mcz
    static readonly createClientMessage: (
        arg0: unknown,
        arg1: unknown,
        arg2?: Isaac
    ) => OutgoingMessage & {
        // 789 obf: bootstrap._sz
        method_541: () => void;
    } = TcpConnectionMessage.#method_4599;
}
