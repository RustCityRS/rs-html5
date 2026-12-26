import type { Packet } from '../bytepacking/Packet';

// 855 obf: bootstrap.vs
export class class_118 {
    readonly #field_1: unknown;

    // 855 obf: bootstrap.vs.<init>
    constructor(arg0: {
        // 855 obf: bootstrap.data
        data: Packet | undefined;
    }) {
        if (arg0.data === undefined) {
            throw new Error('909 ');
        }
        const var3 = arg0.data;
        while (true) {
            const var4 = var3.g1();
            if (var4 === 0) {
                break;
            } else if (var4 === 1) {
                this.#field_1 = var3.method_142();
            } else {
                throw new Error('908 ' + var4);
            }
        }
    }

    // 855 obf: bootstrap.vs._ebz
    method_3542(): unknown {
        return this.#field_1;
    }
}
