import type { Packet } from '../bytepacking/Packet';

// 854 obf: bootstrap.qd
export class class_102 {
    readonly #field_1: unknown;

    // 854 obf: bootstrap.qd.<init>
    constructor(arg0: {
        // 854 obf: bootstrap.data
        data: Packet | undefined;
    }) {
        if (arg0.data === undefined) {
            throw new Error('1118 ');
        }
        const var3 = arg0.data;
        while (true) {
            const var4 = var3.g1();
            if (var4 === 0) {
                break;
            } else if (var4 === 1) {
                this.#field_1 = var3.method_112();
            } else {
                throw new Error('1117 ' + var4);
            }
        }
    }

    // 854 obf: bootstrap.qd._ecp
    method_2224(): unknown {
        return this.#field_1;
    }
}
