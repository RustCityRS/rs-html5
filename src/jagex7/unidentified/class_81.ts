import { HTTPRequest } from '../hal/http/HTTPRequest';

// 783 obf: bootstrap.bwz.d
// 783 obf: bootstrap.bwz
export class class_81 {
    // 783 obf: bootstrap.bwz.c
    static #field_6748: {
        // 783 obf: bootstrap._ckm
        field_3224: { method_2177: () => { method_1760: () => unknown } };
    };

    // 783 obf: bootstrap.bwz.e
    static #field_6749 = '';

    // 783 obf: bootstrap.bwz.b
    static #field_6750 = '';

    // 783 obf: bootstrap.bwz.a
    static #field_6751 = '';

    private constructor() {}

    // 783 obf: bootstrap.bwz._ifc
    static method_2376(arg0: string): void {
        class_81.#field_6749 = arg0;
    }

    // 783 obf: bootstrap.bwz._bg
    static method_1(
        arg0: {
            // 783 obf: bootstrap._ckm
            field_3224: { method_2177: () => { method_1760: () => unknown } };
        },
        arg1: string,
        arg2: string
    ): void {
        class_81.#field_6748 = arg0;
        class_81.#field_6750 = arg1;
        class_81.#field_6751 = arg2;
    }

    // 783 obf: bootstrap.bwz._pmj
    static method_3885(
        arg0: {
            // 783 obf: bootstrap.stack
            stack: unknown;
        },
        arg1?: string
    ): void {
        let var1 = '';
        var1 += arg0.stack;
        if (arg1 !== undefined) {
            var1 += ' | ' + arg1;
        }
        const var2 = {
            u: class_81.#field_6749,
            c: class_81.#field_6750,
            cs: class_81.#field_6751,
            uas: navigator.userAgent,
            e: var1
        };
        (HTTPRequest.get as ((arg0: string, arg1: typeof var2) => (arg0: unknown) => void) & typeof HTTPRequest.get)(
            class_81.#field_6748.field_3224.method_2177().method_1760() + '/clienterror.ws',
            var2
        );
    }
}
