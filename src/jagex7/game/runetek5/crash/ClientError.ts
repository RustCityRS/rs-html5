import { HTTPRequest } from '../../../hal/http/HTTPRequest';

// 822 obf: bootstrap.buh.e
// 822 obf: bootstrap.buh
export class ClientError {
    // 822 obf: bootstrap.buh.b
    static #field_7022: {
        // 822 obf: bootstrap._clf
        field_3415: { method_2092: () => { method_2084: () => unknown } };
    };

    // 822 obf: bootstrap.buh.g
    static #field_7023 = '';

    // 822 obf: bootstrap.buh.a
    static #field_7024 = '';

    // 822 obf: bootstrap.buh.d
    static #field_7025 = '';

    // 822 obf: bootstrap.buh.c
    static #field_7026 = '';

    private constructor() {}

    // 822 obf: bootstrap.buh._fig
    static method_1740(arg0: string): void {
        ClientError.#field_7023 = arg0;
    }

    // 822 obf: bootstrap.buh._bg
    static method_1(
        arg0: {
            // 822 obf: bootstrap._clf
            field_3415: { method_2092: () => { method_2084: () => unknown } };
        },
        arg1: string,
        arg2: string,
        arg3: string
    ): void {
        ClientError.#field_7022 = arg0;
        ClientError.#field_7024 = arg1;
        ClientError.#field_7025 = arg2;
        ClientError.#field_7026 = arg3;
    }

    // 822 obf: bootstrap.buh._qdm
    static reportError(
        arg0: {
            // 822 obf: bootstrap._bwr
            field_970: unknown;
            // 822 obf: bootstrap.stack
            stack: { indexOf: (arg0: unknown) => number };
        },
        arg1?: string
    ): void {
        let var1 = '';
        if (arg0.field_970 !== undefined && (arg0.stack === undefined || arg0.stack.indexOf(arg0.field_970) === -1)) {
            var1 += arg0.field_970 + '\n';
        }
        if (arg0.stack !== undefined) {
            var1 += arg0.stack;
        }
        if (arg1 !== undefined) {
            var1 += ' | ' + arg1;
        }
        const var2 = {
            u: ClientError.#field_7023,
            c: ClientError.#field_7024,
            cs: ClientError.#field_7025,
            n: ClientError.#field_7026,
            uas: navigator.userAgent,
            e: var1
        };
        (HTTPRequest.get as ((arg0: string, arg1: typeof var2) => (arg0: unknown) => void) & typeof HTTPRequest.get)(
            ClientError.#field_7022.field_3415.method_2092().method_2084() + '/clienterror.ws',
            var2
        );
    }
}
