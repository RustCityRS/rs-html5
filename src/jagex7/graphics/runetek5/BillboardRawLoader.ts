import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { class_86 } from '../../unidentified/class_86';

// 783 obf: bootstrap.bve.d
// 783 obf: bootstrap.bve
export class BillboardRawLoader {
    // Candidate method: _pf = service
    // 783 obf: bootstrap.bve.e
    static #field_4164: {
        // 783 obf: bootstrap._srz
        method_307: (arg0: unknown) => unknown;

        // 783 obf: bootstrap._ssh
        method_308: (arg0: unknown, arg1: number) => unknown;

        // 783 obf: bootstrap._ssb
        method_309: (arg0: unknown) => { method_310: (arg0: number) => number };

        // 783 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };

    // 783 obf: bootstrap.bve.b
    static #field_4165: unknown;

    // 783 obf: bootstrap.bve.a
    static #field_4166 = 0;

    // 783 obf: bootstrap.bve.f
    static #field_4167 = 0;

    // 783 obf: bootstrap.bve.c
    static #field_4168: class_86[] | null = null;

    private constructor() {}

    // 783 obf: bootstrap.bve._fuu
    static method_311(): number {
        return BillboardRawLoader.#field_4166;
    }

    // 783 obf: bootstrap.bve._lgw
    static method_312(): number {
        return BillboardRawLoader.#field_4167;
    }

    // 783 obf: bootstrap.bve._lgy
    static method_313(): class_86[] | null {
        return BillboardRawLoader.#field_4168;
    }

    // 783 obf: bootstrap.bve._bg
    static method_1(
        arg0: {
            // 783 obf: bootstrap._srz
            method_307: (arg0: unknown) => unknown;

            // 783 obf: bootstrap._ssh
            method_308: (arg0: unknown, arg1: number) => unknown;

            // 783 obf: bootstrap._ssb
            method_309: (arg0: unknown) => { method_310: (arg0: number) => number };

            // 783 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown
    ): void {
        BillboardRawLoader.#field_4164 = arg0;
        BillboardRawLoader.#field_4165 = arg1;
    }

    // 783 obf: bootstrap.bve._it
    static method_68(): void {
        BillboardRawLoader.#field_4166 = 0;
        BillboardRawLoader.#field_4167 = 0;
        BillboardRawLoader.#field_4168 = null;
    }

    // 783 obf: bootstrap.bve._lgz
    static method_314(arg0: number): class_86 {
        return BillboardRawLoader.#field_4168![arg0];
    }

    // 783 obf: bootstrap.bve._pf
    static method_46(): boolean {
        if (!BillboardRawLoader.#field_4164.method_307(BillboardRawLoader.#field_4165)) {
            return false;
        }
        if (BillboardRawLoader.#field_4168 === null) {
            const var1 = BillboardRawLoader.#field_4164.method_308(BillboardRawLoader.#field_4165, 0);
            if (var1) {
                BillboardRawLoader.#field_4167 = BillboardRawLoader.#field_4164.method_309(BillboardRawLoader.#field_4165).method_310(0);
                BillboardRawLoader.#field_4168 = new Array<class_86>(BillboardRawLoader.#field_4167 + 1);
                for (let var2 = 0; var2 < BillboardRawLoader.#field_4167; var2++) {
                    const var3 = BillboardRawLoader.#field_4164.getFile(BillboardRawLoader.#field_4165, 0, var2, Js5FetchPriority.COPY);
                    if (var3 !== undefined) {
                        BillboardRawLoader.#field_4168[var2] = new (class_86 as (new (arg0: typeof var3) => class_86) & typeof class_86)(
                            var3
                        );
                        BillboardRawLoader.#field_4166++;
                    }
                }
                return true;
            }
        }
        return false;
    }
}
