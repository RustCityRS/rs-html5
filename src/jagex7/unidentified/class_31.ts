import type { Packet } from '../bytepacking/Packet';

// 783 obf: bootstrap.bir
export class class_31 {
    readonly #field_1: number = -1;

    // 783 obf: bootstrap.bir.<init>
    constructor(arg0: {
        // 783 obf: bootstrap.data
        data: Packet | undefined;
    }) {
        if (arg0.data === undefined) {
            throw new Error('1715 ');
        }
        const var3 = arg0.data;
        while (true) {
            const var4 = var3.g1();
            if (var4 === 0) {
                break;
            } else if (var4 === 1) {
                this.#field_1 = var3.method_171();
            } else {
                throw new Error('1714 ' + var4);
            }
        }
    }

    // 783 obf: bootstrap.bir._twh
    method_2584(): number {
        return this.#field_1;
    }
}
