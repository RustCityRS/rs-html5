import type { Isaac } from '../../../encryption/Isaac';
import { OutgoingMessage } from './OutgoingMessage';

// 783 obf: bootstrap.bzf.c
// 783 obf: bootstrap.bzf
export class TcpConnectionMessage {
    // 783 obf: bootstrap.bzf.a
    static readonly #field_5620 = new Array<
        OutgoingMessage & {
            // 783 obf: bootstrap._tj
            method_1261: () => void;
        }
    >(300);

    // 783 obf: bootstrap.bzf.d
    static #field_5621 = 0;

    // 783 obf: bootstrap.bzf.b
    static readonly #method_4564 = (arg0: unknown, arg1: unknown, arg2?: Isaac) => {
        let var1: OutgoingMessage & {
            // 783 obf: bootstrap._tj
            method_1261: () => void;
        };
        if (TcpConnectionMessage.#field_5621 === 0) {
            const instance = OutgoingMessage();
            function installMethod_1261(value: typeof instance & Partial<typeof var1>): asserts value is typeof var1 {
                value.method_1261 = (): void => {
                    if (TcpConnectionMessage.#field_5621 < TcpConnectionMessage.#field_5620.length) {
                        TcpConnectionMessage.#field_5620[TcpConnectionMessage.#field_5621++] = var1;
                    }
                };
            }
            installMethod_1261(instance);
            var1 = instance;
        } else {
            var1 = TcpConnectionMessage.#field_5620[--TcpConnectionMessage.#field_5621];
        }
        (var1.setup as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2_2: typeof arg2) => void) & typeof var1.setup)(arg0, arg1, arg2);
        return var1;
    };

    private constructor() {}

    // 783 obf: bootstrap.bzf._lxz
    static readonly createClientMessage: (
        arg0: unknown,
        arg1: unknown,
        arg2?: Isaac
    ) => OutgoingMessage & {
        // 783 obf: bootstrap._tj
        method_1261: () => void;
    } = TcpConnectionMessage.#method_4564;
}
