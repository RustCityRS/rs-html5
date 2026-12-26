import type { Packet } from '../bytepacking/Packet';

// 831 obf: bootstrap.bzo
export class class_72 {
    readonly #field_1: number = -1;

    // 831 obf: bootstrap.bzo.<init>
    constructor(arg0: {
        // 831 obf: bootstrap.data
        data: Packet | undefined;
    }) {
        if (arg0.data === undefined) {
            throw new Error('835 ');
        }
        const var3 = arg0.data;
        while (true) {
            const var4 = var3.g1();
            if (var4 === 0) {
                break;
            } else if (var4 === 1) {
                this.#field_1 = var3.method_226();
            } else {
                throw new Error('834 ' + var4);
            }
        }
    }

    // 831 obf: bootstrap.bzo._vgz
    method_3875(): number {
        return this.#field_1;
    }
}
