import type { Packet } from '../bytepacking/Packet';

// 854 obf: bootstrap.bsk
export class class_50 {
    readonly #field_1: number = -1;

    // 854 obf: bootstrap.bsk.<init>
    constructor(arg0: {
        // 854 obf: bootstrap.data
        data: Packet | undefined;
    }) {
        if (arg0.data === undefined) {
            throw new Error('1852 ');
        }
        const var3 = arg0.data;
        while (true) {
            const var4 = var3.g1();
            if (var4 === 0) {
                break;
            } else if (var4 === 1) {
                this.#field_1 = var3.method_112();
            } else {
                throw new Error('1851 ' + var4);
            }
        }
    }

    // 854 obf: bootstrap.bsk._vjh
    method_2952(): number {
        return this.#field_1;
    }
}
