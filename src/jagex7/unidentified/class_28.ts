import type { Packet } from '../bytepacking/Packet';

// 789 obf: bootstrap.bfl
export class class_28 {
    readonly #field_1: number = -1;

    // 789 obf: bootstrap.bfl.<init>
    constructor(arg0: {
        // 789 obf: bootstrap.data
        data: Packet | undefined;
    }) {
        if (arg0.data === undefined) {
            throw new Error('1256 ');
        }
        const var3 = arg0.data;
        while (true) {
            const var4 = var3.g1();
            if (var4 === 0) {
                break;
            } else if (var4 === 1) {
                this.#field_1 = var3.method_46();
            } else {
                throw new Error('1255 ' + var4);
            }
        }
    }

    // 789 obf: bootstrap.bfl._uhb
    method_2658(): number {
        return this.#field_1;
    }
}
