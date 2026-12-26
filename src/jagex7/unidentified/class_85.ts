import type { Packet } from '../bytepacking/Packet';

// 822 obf: bootstrap.byz
export class class_85 {
    #field_1: unknown;

    // 822 obf: bootstrap.byz.<init>
    constructor(arg0: Packet) {
        if (arg0 === undefined) {
            throw new Error('922 ');
        }

        this.#field_1 = arg0.method_841();
    }

    // 822 obf: bootstrap.byz._fif
    getDisplayName(): unknown {
        return this.#field_1;
    }

    // 822 obf: bootstrap.byz._fig
    method_1740(arg0: unknown): void {
        this.#field_1 = arg0;
    }
}
