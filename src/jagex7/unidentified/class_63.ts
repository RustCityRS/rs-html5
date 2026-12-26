import type { Packet } from '../bytepacking/Packet';

// 780 obf: bootstrap.boo
export class class_63 {
    readonly #field_1: unknown;

    // 780 obf: bootstrap.boo.<init>
    constructor(arg0: {
        // 780 obf: bootstrap.data
        data: Packet | undefined;
    }) {
        if (arg0.data === undefined) {
            throw new Error('736 ');
        }
        const var3 = arg0.data;
        while (true) {
            const var4 = var3.g1();
            if (var4 === 0) {
                break;
            } else if (var4 === 1) {
                this.#field_1 = var3.method_69();
            } else {
                throw new Error('735 ' + var4);
            }
        }
    }

    // 780 obf: bootstrap.boo._dxx
    method_3713(): unknown {
        return this.#field_1;
    }
}
