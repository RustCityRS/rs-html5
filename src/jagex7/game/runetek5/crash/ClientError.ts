import { HTTPRequest } from '../../../hal/http/HTTPRequest';

// 854 obf: bootstrap.ff.e
// 854 obf: bootstrap.ff
export class ClientError {
    // 854 obf: bootstrap.ff.a
    static #field_6852: {
        // 854 obf: bootstrap._clx
        field_3697: { method_2885: () => { method_2297: () => unknown } };
    };

    // 854 obf: bootstrap.ff.g
    static #field_6853 = '';

    // 854 obf: bootstrap.ff.c
    static #field_6854 = '';

    // 854 obf: bootstrap.ff.b
    static #field_6855 = '';

    // 854 obf: bootstrap.ff.d
    static #field_6856 = '';

    private constructor() {}

    // 854 obf: bootstrap.ff._fft
    static method_2789(arg0: string): void {
        ClientError.#field_6853 = arg0;
    }

    // 854 obf: bootstrap.ff._bg
    static method_1(
        arg0: {
            // 854 obf: bootstrap._clx
            field_3697: { method_2885: () => { method_2297: () => unknown } };
        },
        arg1: string,
        arg2: string,
        arg3: string
    ): void {
        ClientError.#field_6852 = arg0;
        ClientError.#field_6854 = arg1;
        ClientError.#field_6855 = arg2;
        ClientError.#field_6856 = arg3;
    }

    // 854 obf: bootstrap.ff._qmm
    static reportError(
        arg0: {
            // 854 obf: bootstrap._bws
            field_1098: unknown;
            // 854 obf: bootstrap.stack
            stack: { indexOf: (arg0: unknown) => number };
        },
        arg1?: string
    ): void {
        let var1 = '';
        if (arg0.field_1098 !== undefined && (arg0.stack === undefined || arg0.stack.indexOf(arg0.field_1098) === -1)) {
            var1 += arg0.field_1098 + '\n';
        }
        if (arg0.stack !== undefined) {
            var1 += arg0.stack;
        }
        if (arg1 !== undefined) {
            var1 += ' | ' + arg1;
        }
        const var2 = {
            u: ClientError.#field_6853,
            c: ClientError.#field_6854,
            cs: ClientError.#field_6855,
            n: ClientError.#field_6856,
            uas: navigator.userAgent,
            e: var1
        };
        (HTTPRequest.get as ((arg0: string, arg1: typeof var2) => (arg0: unknown) => void) & typeof HTTPRequest.get)(
            ClientError.#field_6852.field_3697.method_2885().method_2297() + '/clienterror.ws',
            var2
        );
    }
}
