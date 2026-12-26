import { HTTPRequest } from '../hal/http/HTTPRequest';

// 780 obf: bootstrap.pg.e
// 780 obf: bootstrap.pg
export class class_144 {
    // 780 obf: bootstrap.pg.a
    static #field_6655: {
        // 780 obf: bootstrap._ckw
        field_3667: { method_3324: () => { method_1554: () => unknown } };
    };

    // 780 obf: bootstrap.pg.d
    static #field_6656 = '';

    // 780 obf: bootstrap.pg.b
    static #field_6657 = '';

    // 780 obf: bootstrap.pg.c
    static #field_6658 = '';

    private constructor() {}

    // 780 obf: bootstrap.pg._ifu
    static method_2991(arg0: string): void {
        class_144.#field_6656 = arg0;
    }

    // 780 obf: bootstrap.pg._bi
    static method_7(
        arg0: {
            // 780 obf: bootstrap._ckw
            field_3667: { method_3324: () => { method_1554: () => unknown } };
        },
        arg1: string,
        arg2: string
    ): void {
        class_144.#field_6655 = arg0;
        class_144.#field_6657 = arg1;
        class_144.#field_6658 = arg2;
    }

    // 780 obf: bootstrap.pg._pmk
    static method_3852(
        arg0: {
            // 780 obf: bootstrap.stack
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
            u: class_144.#field_6656,
            c: class_144.#field_6657,
            cs: class_144.#field_6658,
            uas: navigator.userAgent,
            e: var1
        };
        (HTTPRequest.get as ((arg0: string, arg1: typeof var2) => (arg0: unknown) => void) & typeof HTTPRequest.get)(
            class_144.#field_6655.field_3667.method_3324().method_1554() + '/clienterror.ws',
            var2
        );
    }
}
