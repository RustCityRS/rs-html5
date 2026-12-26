import { HTTPRequest } from '../../../hal/http/HTTPRequest';

// 831 obf: bootstrap.buy.g
// 831 obf: bootstrap.buy
export class ClientError {
    // 831 obf: bootstrap.buy.c
    static #field_7117: {
        // 831 obf: bootstrap._cmd
        field_2697: { method_2567: () => { method_2568: () => unknown } };
    };

    // 831 obf: bootstrap.buy.e
    static #field_7118 = '';

    // 831 obf: bootstrap.buy.b
    static #field_7119 = '';

    // 831 obf: bootstrap.buy.a
    static #field_7120 = '';

    // 831 obf: bootstrap.buy.d
    static #field_7121 = '';

    private constructor() {}

    // 831 obf: bootstrap.buy._fiw
    static method_1741(arg0: string): void {
        ClientError.#field_7118 = arg0;
    }

    // 831 obf: bootstrap.buy._bg
    static method_21(
        arg0: {
            // 831 obf: bootstrap._cmd
            field_2697: { method_2567: () => { method_2568: () => unknown } };
        },
        arg1: string,
        arg2: string,
        arg3: string
    ): void {
        ClientError.#field_7117 = arg0;
        ClientError.#field_7119 = arg1;
        ClientError.#field_7120 = arg2;
        ClientError.#field_7121 = arg3;
    }

    // 831 obf: bootstrap.buy._qkv
    static reportError(
        arg0: {
            // 831 obf: bootstrap._bxl
            field_387: unknown;
            // 831 obf: bootstrap.stack
            stack: { indexOf: (arg0: unknown) => number };
        },
        arg1?: string
    ): void {
        let var1 = '';
        if (arg0.field_387 !== undefined && (arg0.stack === undefined || arg0.stack.indexOf(arg0.field_387) === -1)) {
            var1 += arg0.field_387 + '\n';
        }
        if (arg0.stack !== undefined) {
            var1 += arg0.stack;
        }
        if (arg1 !== undefined) {
            var1 += ' | ' + arg1;
        }
        const var2 = {
            u: ClientError.#field_7118,
            c: ClientError.#field_7119,
            cs: ClientError.#field_7120,
            n: ClientError.#field_7121,
            uas: navigator.userAgent,
            e: var1
        };
        (HTTPRequest.get as ((arg0: string, arg1: typeof var2) => (arg0: unknown) => void) & typeof HTTPRequest.get)(
            ClientError.#field_7117.field_2697.method_2567().method_2568() + '/clienterror.ws',
            var2
        );
    }
}
