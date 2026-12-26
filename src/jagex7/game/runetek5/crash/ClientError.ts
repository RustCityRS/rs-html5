import { HTTPRequest } from '../../../hal/http/HTTPRequest';

// 855 obf: bootstrap.tk.g
// 855 obf: bootstrap.tk
export class ClientError {
    // 855 obf: bootstrap.tk.d
    static #field_6960: {
        // 855 obf: bootstrap._cle
        field_2463: { method_2288: () => { method_2289: () => unknown } };
    };

    // 855 obf: bootstrap.tk.a
    static #field_6961 = '';

    // 855 obf: bootstrap.tk.c
    static #field_6962 = '';

    // 855 obf: bootstrap.tk.b
    static #field_6963 = '';

    // 855 obf: bootstrap.tk.e
    static #field_6964 = '';

    private constructor() {}

    // 855 obf: bootstrap.tk._ffb
    static method_2987(arg0: string): void {
        ClientError.#field_6961 = arg0;
    }

    // 855 obf: bootstrap.tk._bg
    static method_1(
        arg0: {
            // 855 obf: bootstrap._cle
            field_2463: { method_2288: () => { method_2289: () => unknown } };
        },
        arg1: string,
        arg2: string,
        arg3: string
    ): void {
        ClientError.#field_6960 = arg0;
        ClientError.#field_6962 = arg1;
        ClientError.#field_6963 = arg2;
        ClientError.#field_6964 = arg3;
    }

    // 855 obf: bootstrap.tk._qmm
    static reportError(
        arg0: {
            // 855 obf: bootstrap._bwk
            field_581: unknown;
            // 855 obf: bootstrap.stack
            stack: { indexOf: (arg0: unknown) => number };
        },
        arg1?: string
    ): void {
        let var1 = '';
        if (arg0.field_581 !== undefined && (arg0.stack === undefined || arg0.stack.indexOf(arg0.field_581) === -1)) {
            var1 += arg0.field_581 + '\n';
        }
        if (arg0.stack !== undefined) {
            var1 += arg0.stack;
        }
        if (arg1 !== undefined) {
            var1 += ' | ' + arg1;
        }
        const var2 = {
            u: ClientError.#field_6961,
            c: ClientError.#field_6962,
            cs: ClientError.#field_6963,
            n: ClientError.#field_6964,
            uas: navigator.userAgent,
            e: var1
        };
        (HTTPRequest.get as ((arg0: string, arg1: typeof var2) => (arg0: unknown) => void) & typeof HTTPRequest.get)(
            ClientError.#field_6960.field_2463.method_2288().method_2289() + '/clienterror.ws',
            var2
        );
    }
}
