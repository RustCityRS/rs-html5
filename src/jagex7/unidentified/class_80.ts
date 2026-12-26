import type { Packet } from '../bytepacking/Packet';

// 855 obf: bootstrap.hr
export class class_80 {
    readonly #field_1: number = -1;

    // 855 obf: bootstrap.hr.<init>
    constructor(arg0: {
        // 855 obf: bootstrap.data
        data: Packet | undefined;
    }) {
        if (arg0.data === undefined) {
            throw new Error('1643 ');
        }
        const var3 = arg0.data;
        while (true) {
            const var4 = var3.g1();
            if (var4 === 0) {
                break;
            } else if (var4 === 1) {
                this.#field_1 = var3.method_142();
            } else {
                throw new Error('1642 ' + var4);
            }
        }
    }

    // 855 obf: bootstrap.hr._vje
    method_3422(): number {
        return this.#field_1;
    }
}
