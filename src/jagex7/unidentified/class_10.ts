import type { Packet } from '../bytepacking/Packet';

// 822 obf: bootstrap.bdj
export class class_10 {
    readonly #field_1: unknown;

    // 822 obf: bootstrap.bdj.<init>
    constructor(arg0: {
        // 822 obf: bootstrap.data
        data: Packet | undefined;
    }) {
        if (arg0.data === undefined) {
            throw new Error('855 ');
        }
        const var3 = arg0.data;
        while (true) {
            const var4 = var3.g1();
            if (var4 === 0) {
                break;
            } else if (var4 === 1) {
                this.#field_1 = var3.method_116();
            } else {
                throw new Error('854 ' + var4);
            }
        }
    }

    // 822 obf: bootstrap.bdj._efa
    method_2990(): unknown {
        return this.#field_1;
    }
}
