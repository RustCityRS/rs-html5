import type { Packet } from '../bytepacking/Packet';

// 831 obf: bootstrap.buk
export class class_60 {
    readonly #field_1: unknown;

    // 831 obf: bootstrap.buk.<init>
    constructor(arg0: {
        // 831 obf: bootstrap.data
        data: Packet | undefined;
    }) {
        if (arg0.data === undefined) {
            throw new Error('118 ');
        }
        const var3 = arg0.data;
        while (true) {
            const var4 = var3.g1();
            if (var4 === 0) {
                break;
            } else if (var4 === 1) {
                this.#field_1 = var3.method_226();
            } else {
                throw new Error('117 ' + var4);
            }
        }
    }

    // 831 obf: bootstrap.buk._efj
    method_3503(): unknown {
        return this.#field_1;
    }
}
