import { HTTPRequest } from '../../../hal/http/HTTPRequest';

// 858 obf: bootstrap.qq.g
// 858 obf: bootstrap.qq
export class ClientError {
    // Candidate method: _bf = init
    // 858 obf: bootstrap.qq.a
    static #field_5293: {
        // 858 obf: bootstrap._cmp
        worldSwitcher: { method_1635: () => { getHTTPURL: () => unknown } };
    };

    // 858 obf: bootstrap.qq.d
    static #field_5294 = '';

    // 858 obf: bootstrap.qq.b
    static #field_5295 = '';

    // 858 obf: bootstrap.qq.e
    static #field_5296 = '';

    // 858 obf: bootstrap.qq.c
    static #field_5297 = '';

    private constructor() {}

    // 858 obf: bootstrap.qq._fez
    static method_649(arg0: string): void {
        ClientError.#field_5294 = arg0;
    }

    // 858 obf: bootstrap.qq._bf
    static method_7(
        arg0: {
            // 858 obf: bootstrap._cmp
            worldSwitcher: { method_1635: () => { getHTTPURL: () => unknown } };
        },
        arg1: unknown,
        arg2: unknown,
        arg3: string
    ): void {
        ClientError.#field_5293 = arg0;
        ClientError.#field_5295 = arg1 as string;
        ClientError.#field_5296 = arg2 as string;
        ClientError.#field_5297 = arg3;
    }

    // 858 obf: bootstrap.qq._qln
    static reportError(
        arg0: {
            // 858 obf: bootstrap._bxo
            field_860: unknown;
            // 858 obf: bootstrap.stack
            stack: { indexOf: (arg0: unknown) => number };
        },
        arg1?: string
    ): void {
        let var1 = '';
        if (arg0.field_860 !== undefined && (arg0.stack === undefined || arg0.stack.indexOf(arg0.field_860) === -1)) {
            var1 += arg0.field_860 + '\n';
        }
        if (arg0.stack !== undefined) {
            var1 += arg0.stack;
        }
        if (arg1 !== undefined) {
            var1 += ' | ' + arg1;
        }
        const var2 = {
            u: ClientError.#field_5294,
            c: ClientError.#field_5295,
            cs: ClientError.#field_5296,
            n: ClientError.#field_5297,
            uas: navigator.userAgent,
            e: var1
        };
        (HTTPRequest.get as ((arg0: string, arg1: typeof var2) => (arg0: unknown) => void) & typeof HTTPRequest.get)(
            ClientError.#field_5293.worldSwitcher.method_1635().getHTTPURL() + '/clienterror.ws',
            var2
        );
    }
}
