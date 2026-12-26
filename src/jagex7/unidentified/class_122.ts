import type { Packet } from '../bytepacking/Packet';

// 780 obf: bootstrap.hc
export class class_122 {
    readonly #field_1: number = -1;

    // 780 obf: bootstrap.hc.<init>
    constructor(arg0: {
        // 780 obf: bootstrap.data
        data: Packet | undefined;
    }) {
        if (arg0.data === undefined) {
            throw new Error('1430 ');
        }
        const var3 = arg0.data;
        while (true) {
            const var4 = var3.g1();
            if (var4 === 0) {
                break;
            } else if (var4 === 1) {
                this.#field_1 = var3.method_69();
            } else {
                throw new Error('1429 ' + var4);
            }
        }
    }

    // 780 obf: bootstrap.hc._tva
    method_3583(): number {
        return this.#field_1;
    }
}
