import type { Isaac } from '../../../encryption/Isaac';
import { OutgoingMessage } from './OutgoingMessage';

// 858 obf: bootstrap.bfb.b
// 858 obf: bootstrap.bfb
export class TcpConnectionMessage {
    // 858 obf: bootstrap.bfb.a
    static readonly #field_4117 = new Array<
        OutgoingMessage & {
            // 858 obf: bootstrap._ts
            recycle: () => void;
        }
    >(300);

    // 858 obf: bootstrap.bfb.d
    static #field_4118 = 0;

    // 858 obf: bootstrap.bfb.c
    static readonly #method_3654 = (arg0: unknown, arg1: unknown, arg2?: Isaac) => {
        let var1: OutgoingMessage & {
            // 858 obf: bootstrap._ts
            recycle: () => void;
        };
        if (TcpConnectionMessage.#field_4118 === 0) {
            const instance = OutgoingMessage();
            function installRecycle(value: typeof instance & Partial<typeof var1>): asserts value is typeof var1 {
                value.recycle = (): void => {
                    if (TcpConnectionMessage.#field_4118 < TcpConnectionMessage.#field_4117.length) {
                        TcpConnectionMessage.#field_4117[TcpConnectionMessage.#field_4118++] = var1;
                    }
                };
            }
            installRecycle(instance);
            var1 = instance;
        } else {
            var1 = TcpConnectionMessage.#field_4117[--TcpConnectionMessage.#field_4118];
        }
        (var1.setup as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2_2: typeof arg2) => void) & typeof var1.setup)(arg0, arg1, arg2);
        return var1;
    };

    private constructor() {}

    // 858 obf: bootstrap.bfb._mms
    static readonly createClientMessage: (
        arg0: unknown,
        arg1: unknown,
        arg2?: Isaac
    ) => OutgoingMessage & {
        // 858 obf: bootstrap._ts
        recycle: () => void;
    } = TcpConnectionMessage.#method_3654;
}
