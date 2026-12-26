import { HTTPRequest } from '../hal/http/HTTPRequest';

// 789 obf: bootstrap.yt.e
// 789 obf: bootstrap.yt
export class class_182 {
    // 789 obf: bootstrap.yt.d
    static #field_6048: {
        // 789 obf: bootstrap._ckz
        field_2510: { method_2224: () => { method_2210: () => unknown } };
    };

    // 789 obf: bootstrap.yt.f
    static #field_6049 = '';

    // 789 obf: bootstrap.yt.a
    static #field_6050 = '';

    // 789 obf: bootstrap.yt.b
    static #field_6051 = '';

    // 789 obf: bootstrap.yt.c
    static #field_6052 = '';

    private constructor() {}

    // 789 obf: bootstrap.yt._ihd
    static method_1715(arg0: string): void {
        class_182.#field_6049 = arg0;
    }

    // 789 obf: bootstrap.yt._bi
    static method_27(
        arg0: {
            // 789 obf: bootstrap._ckz
            field_2510: { method_2224: () => { method_2210: () => unknown } };
        },
        arg1: string,
        arg2: string,
        arg3: string
    ): void {
        class_182.#field_6048 = arg0;
        class_182.#field_6050 = arg1;
        class_182.#field_6051 = arg2;
        class_182.#field_6052 = arg3;
    }

    // 789 obf: bootstrap.yt._pup
    static method_3166(
        arg0: {
            // 789 obf: bootstrap.stack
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
            u: class_182.#field_6049,
            c: class_182.#field_6050,
            cs: class_182.#field_6051,
            n: class_182.#field_6052,
            uas: navigator.userAgent,
            e: var1
        };
        (HTTPRequest.get as ((arg0: string, arg1: typeof var2) => (arg0: unknown) => void) & typeof HTTPRequest.get)(
            class_182.#field_6048.field_2510.method_2224().method_2210() + '/clienterror.ws',
            var2
        );
    }
}
