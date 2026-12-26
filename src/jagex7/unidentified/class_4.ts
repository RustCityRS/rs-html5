import type { Packet } from '../bytepacking/Packet';

// 822 obf: bootstrap.bbx
export class class_4 {
    readonly #field_1: number = -1;

    // 822 obf: bootstrap.bbx.<init>
    constructor(arg0: {
        // 822 obf: bootstrap.data
        data: Packet | undefined;
    }) {
        if (arg0.data === undefined) {
            throw new Error('1573 ');
        }
        const var3 = arg0.data;
        while (true) {
            const var4 = var3.g1();
            if (var4 === 0) {
                break;
            } else if (var4 === 1) {
                this.#field_1 = var3.method_116();
            } else {
                throw new Error('1572 ' + var4);
            }
        }
    }

    // 822 obf: bootstrap.bbx._uwp
    method_3006(): number {
        return this.#field_1;
    }
}
