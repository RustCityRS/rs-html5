import type { Packet } from '../bytepacking/Packet';

// 789 obf: bootstrap.yf
export class class_177 {
    readonly #field_1: unknown;

    // 789 obf: bootstrap.yf.<init>
    constructor(arg0: {
        // 789 obf: bootstrap.data
        data: Packet | undefined;
    }) {
        if (arg0.data === undefined) {
            throw new Error('550 ');
        }
        const var3 = arg0.data;
        while (true) {
            const var4 = var3.g1();
            if (var4 === 0) {
                break;
            } else if (var4 === 1) {
                this.#field_1 = var3.method_46();
            } else {
                throw new Error('549 ' + var4);
            }
        }
    }

    // 789 obf: bootstrap.yf._dzz
    method_2746(): unknown {
        return this.#field_1;
    }
}
